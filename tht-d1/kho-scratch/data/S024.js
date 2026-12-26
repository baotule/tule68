makeLesson("S024", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Chỗ",
        -100
      ],
      [
        "set",
        "Lá",
        0
      ],
      [
        "go",
        -100,
        10
      ],
      [
        "say",
        "Ao đã sẵn"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -40,
        10
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Khoảng",
        [
          "math",
          "abs",
          [
            "-",
            [
              "var",
              "Chỗ"
            ],
            [
              "pos"
            ]
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Khoảng"
          ],
          60
        ],
        [
          [
            "say",
            "Quá xa"
          ]
        ],
        [
          [
            "set",
            "Đích",
            [
              "pos"
            ]
          ],
          [
            "send",
            "Nhảy"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Nhảy"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Khóa"
          ],
          0
        ],
        [
          [
            "go",
            [
              "var",
              "Đích"
            ],
            10
          ],
          [
            "set",
            "Chỗ",
            [
              "var",
              "Đích"
            ]
          ],
          [
            "add",
            "Lá",
            1
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Lá"
              ],
              3
            ],
            [
              [
                "set",
                "Khóa",
                1
              ],
              [
                "say",
                "Đủ lá"
              ],
              [
                "send",
                "Dấu"
              ]
            ],
            [
              [
                "say",
                [
                  "join",
                  "Lá ",
                  [
                    "var",
                    "Lá"
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Nhảy"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lá"
          ],
          1
        ],
        [
          [
            "go",
            20,
            10
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lá"
          ],
          2
        ],
        [
          [
            "go",
            80,
            10
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Dấu"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "say",
        "Hãy chạm lá"
      ]
    ],
    [
      1,
      [
        "receive",
        "Dấu"
      ],
      [
        "say",
        "Đủ lá"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Chỗ",
    "Lá",
    "Đích",
    "Khoảng"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "Đích",
    "Khoảng"
  ],
  "bugs": [
    {
      "path": [
        2,
        3,
        1
      ],
      "kind": "variable",
      "wrong": [
        ">",
        [
          "var",
          "Khoảng"
        ],
        50
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 80,
    "y": 10,
    "startX": -100,
    "Lá": 3,
    "Chỗ": 80,
    "Khóa": 1,
    "say": "Đủ lá"
  },
  "hint": "Rút tầm nhảy:Đổi 60 thành 50 rồi xem Ếch còn sang lá không.",
  "positions": [
    [
      -100,
      10
    ],
    [
      150,
      -50
    ],
    [
      -40,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    90
  ],
  "layers": [
    3,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 2,
    "taps": 1,
    "guide": "Chạm lần lượt từng lá sen. Ếch chỉ nhảy nếu lá cách chỗ đứng không quá 60. Chạm Ếch thì được nhắc chạm lá. Đủ ba lá thì Cá báo và lá cuối giữ dấu chân.",
    "call": "Lá cuối giữ dấu chân",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "x": 80,
          "y": 10,
          "startX": -100,
          "Lá": 3,
          "Chỗ": 80,
          "Khóa": 1,
          "say": "Đủ lá"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "x": -40,
          "y": 10,
          "startX": -100,
          "Lá": 1,
          "Chỗ": -40,
          "Khóa": 0,
          "say": "Lá 1"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -100,
          "y": 10,
          "startX": -100,
          "Lá": 0,
          "Chỗ": -100,
          "Khóa": 0,
          "say": "Hãy chạm lá"
        }
      }
    ]
  }
});
