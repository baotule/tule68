makeLesson("S240", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bình nhỏ",
        2
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "send",
        "Xóa"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "send",
            "Xóa"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bình nhỏ",
            [
              "+",
              2,
              [
                "mod",
                [
                  "-",
                  [
                    "var",
                    "Bình nhỏ"
                  ],
                  1
                ],
                3
              ]
            ]
          ],
          [
            "nextCostume"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Xóa"
      ],
      [
        "set",
        "Còn",
        11
      ],
      [
        "set",
        "Lần đầy",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "say",
        ""
      ],
      [
        "send",
        "Mực"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "together",
            "Đong"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đong"
      ],
      [
        "send",
        "Xóa"
      ],
      [
        "until",
        [
          "<",
          [
            "var",
            "Còn"
          ],
          [
            "var",
            "Bình nhỏ"
          ]
        ],
        [
          [
            "add",
            "Còn",
            [
              "-",
              0,
              [
                "var",
                "Bình nhỏ"
              ]
            ]
          ],
          [
            "add",
            "Lần đầy",
            1
          ],
          [
            "push",
            [
              "var",
              "Còn"
            ],
            "Dãy"
          ],
          [
            "send",
            "Mực"
          ],
          [
            "wait",
            0.25
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Còn ",
          [
            "var",
            "Còn"
          ]
        ]
      ],
      [
        "set",
        "Bận",
        0
      ]
    ],
    [
      4,
      [
        "receive",
        "Mực"
      ],
      [
        "sety",
        [
          "+",
          -90,
          [
            "×",
            14,
            [
              "var",
              "Còn"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bình nhỏ",
    "Còn",
    "Lần đầy",
    "Bận"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        6,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Còn"
        ],
        [
          "+",
          [
            "var",
            "Bình nhỏ"
          ],
          2
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bình nhỏ": 2,
    "Còn": 1,
    "Lần đầy": 5,
    "list": "9,7,5,3,1",
    "fifthY": -76,
    "Bận": 0
  },
  "hint": "Bình lớn khác:Thử 17 đơn vị và đo lại số lần đầy.",
  "positions": [
    [
      -170,
      -125
    ],
    [
      170,
      -125
    ],
    [
      0,
      -20
    ],
    [
      145,
      25
    ],
    [
      0,
      70
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    26,
    100,
    100,
    100
  ],
  "layers": [
    3,
    3,
    1,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bình lớn chứa 11 đơn vị. Bấm bình nhỏ chọn cỡ 2, 3, 4. Bấm Ếch đong lần lượt từng bình đầy; mỗi lần rót đợi một nhịp và vạch nước hạ theo lượng còn. Dừng ngay khi còn ít hơn cỡ bình; ghi các lần rót và nước còn. Cá xóa lượt.",
    "call": "Ghi số lần rót trọn và lượng lần cuối",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 3
          }
        ],
        "expect": {
          "Bình nhỏ": 2,
          "Còn": 1,
          "Lần đầy": 5,
          "list": "9,7,5,3,1",
          "fifthY": -76,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Bình nhỏ": 3,
          "Còn": 2,
          "Lần đầy": 3,
          "list": "8,5,2",
          "fifthY": -62,
          "fourthWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "delay": 2.5
          }
        ],
        "expect": {
          "Bình nhỏ": 4,
          "Còn": 3,
          "Lần đầy": 2,
          "list": "7,3",
          "fifthY": -48,
          "fourthWear": 3
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "delay": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Còn": 11,
          "Lần đầy": 0,
          "list": "",
          "fifthY": 64
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      8,
      90,
      130,
      122
    ]
  },
  "printCompact": true
});
