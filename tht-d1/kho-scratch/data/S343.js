makeLesson("S343", {
  "scripts": [
    [
      0,
      [
        "receive",
        "Đảo"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "Mã",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Lượt"
            ]
          ],
          [
            "set",
            "U",
            [
              "item",
              1,
              "Dãy"
            ]
          ],
          [
            "set",
            "V",
            [
              "item",
              2,
              "Dãy"
            ]
          ],
          [
            "set",
            "W",
            [
              "item",
              3,
              "Dãy"
            ]
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Mã"
              ],
              1
            ],
            [
              [
                "push",
                [
                  "var",
                  "V"
                ],
                "Dãy"
              ],
              [
                "push",
                [
                  "var",
                  "U"
                ],
                "Dãy"
              ],
              [
                "push",
                [
                  "var",
                  "W"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "U"
                ],
                "Dãy"
              ],
              [
                "push",
                [
                  "var",
                  "W"
                ],
                "Dãy"
              ],
              [
                "push",
                [
                  "var",
                  "V"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "i"
              ],
              2
            ],
            [
              [
                "set",
                "Thẻ",
                [
                  "item",
                  [
                    "var",
                    "Đích"
                  ],
                  "Dãy"
                ]
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "item",
            1,
            "Dãy"
          ],
          4
        ],
        [
          [
            "add",
            "Khớp",
            1
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "item",
            2,
            "Dãy"
          ],
          1
        ],
        [
          [
            "add",
            "Khớp",
            1
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "item",
            3,
            "Dãy"
          ],
          7
        ],
        [
          [
            "add",
            "Khớp",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Khớp"
          ],
          3
        ],
        [
          [
            "send",
            "Về"
          ]
        ],
        [
          [
            "say",
            "Lạc"
          ]
        ]
      ]
    ],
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
        "Đích",
        0
      ],
      [
        "set",
        "Thẻ",
        0
      ],
      [
        "set",
        "Khớp",
        0
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wipe",
        "Lượt"
      ],
      [
        "push",
        4,
        "Dãy"
      ],
      [
        "push",
        1,
        "Dãy"
      ],
      [
        "push",
        7,
        "Dãy"
      ],
      [
        "push",
        1,
        "Lượt"
      ],
      [
        "push",
        2,
        "Lượt"
      ],
      [
        "push",
        2,
        "Lượt"
      ],
      [
        "push",
        1,
        "Lượt"
      ],
      [
        "say",
        "Chọn lá"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đích"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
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
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Đảo"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Đích",
        3
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Đích",
        1
      ]
    ],
    [
      1,
      [
        "receive",
        "Về"
      ],
      [
        "say",
        "Về chỗ"
      ]
    ],
    [
      2,
      [
        "receive",
        "Về"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Thẻ"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Về"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Khớp"
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Đích",
    "Thẻ",
    "Khớp",
    "i",
    "Mã",
    "U",
    "V",
    "W",
    "Giờ",
    "Số"
  ],
  "lists": {
    "Dãy": [],
    "Lượt": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Mã",
    "U",
    "V",
    "W"
  ],
  "bugs": [
    {
      "path": [
        1,
        14
      ],
      "kind": "variable",
      "wrong": [
        "push",
        1,
        "Lượt"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đích": 3,
    "Thẻ": 4,
    "Khớp": 3,
    "Giờ": 3,
    "Số": 4,
    "Khóa": 1,
    "list": "4,1,7",
    "say": "Về chỗ",
    "x": -30,
    "startX": -30
  },
  "hint": "Mã thứ hai:Đổi mã thứ hai từ 2 thành 1.",
  "positions": [
    [
      -30,
      20
    ],
    [
      100,
      30
    ],
    [
      -130,
      -110
    ],
    [
      145,
      100
    ],
    [
      20,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    27,
    27,
    70
  ],
  "layers": [
    5,
    4,
    2,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đồng hồ để nhớ lá 3, hoặc bấm Cá để nhớ lá 1, rồi bấm Ếch. Cả hai cách đều đảo về chỗ cũ, nhưng số nhớ khác nhau. Bấm Ếch khi chưa chọn thì được nhắc.",
    "call": "Phục hồi đường đi bằng cách đảo các lượt",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đích": 3,
          "Thẻ": 4,
          "Khớp": 3,
          "Giờ": 3,
          "Số": 4,
          "Khóa": 1,
          "list": "4,1,7",
          "say": "Về chỗ",
          "x": -30,
          "startX": -30
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Đích": 1,
          "Thẻ": 1,
          "Khớp": 3,
          "Giờ": 3,
          "Số": 1,
          "Khóa": 1,
          "list": "4,1,7",
          "say": "Về chỗ",
          "x": -30,
          "startX": -30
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
          "Đích": 0,
          "Thẻ": 0,
          "Khớp": 0,
          "Giờ": 0,
          "Số": 0,
          "Khóa": 0,
          "list": "4,1,7",
          "say": "Chưa chọn",
          "x": -30,
          "startX": -30
        }
      }
    ]
  },
  "varPositions": {
    "Đích": [
      6,
      6
    ],
    "Thẻ": [
      6,
      34
    ],
    "Khớp": [
      6,
      62
    ],
    "Giờ": [
      6,
      90
    ],
    "Số": [
      6,
      118
    ]
  }
});
