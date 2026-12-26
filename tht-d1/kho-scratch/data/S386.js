makeLesson("S386", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Góc",
        0
      ],
      [
        "set",
        "Thông",
        0
      ],
      [
        "set",
        "Qua",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "go",
        -175,
        -112
      ],
      [
        "send",
        "Quay"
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
            "either",
            [
              "=",
              [
                "var",
                "Thông"
              ],
              1
            ],
            [
              [
                "set",
                "Bận",
                1
              ],
              [
                "glide",
                0.3,
                -175,
                35
              ],
              [
                "glide",
                0.8,
                175,
                35
              ],
              [
                "glide",
                0.3,
                175,
                -112
              ],
              [
                "set",
                "Qua",
                1
              ],
              [
                "set",
                "Bận",
                0
              ],
              [
                "say",
                "Thông đường"
              ]
            ],
            [
              [
                "say",
                "Chưa thẳng"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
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
            "add",
            "Góc",
            90
          ],
          [
            "send",
            "Quay"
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
            "add",
            "Góc",
            -90
          ],
          [
            "send",
            "Quay"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Quay"
      ],
      [
        "dir",
        [
          "var",
          "Góc"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Quay"
      ],
      [
        "dir",
        [
          "×",
          -1,
          [
            "var",
            "Góc"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Quay"
      ],
      [
        "dir",
        [
          "var",
          "Góc"
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Quay"
      ],
      [
        "either",
        [
          "=",
          [
            "mod",
            [
              "var",
              "Góc"
            ],
            180
          ],
          90
        ],
        [
          [
            "set",
            "Thông",
            1
          ],
          [
            "hide"
          ]
        ],
        [
          [
            "set",
            "Thông",
            0
          ],
          [
            "show"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Góc",
    "Thông",
    "Qua",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2
      ],
      "kind": "variable",
      "wrong": [
        "dir",
        [
          "var",
          "Góc"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Góc": 90,
    "thirdDir": 90,
    "fourthDir": -90,
    "fifthDir": 90,
    "Thông": 1,
    "otherVisible": 0,
    "Qua": 1,
    "x": 175
  },
  "hint": "Thêm cửa:Thử cửa D ngược chiều C.",
  "positions": [
    [
      -175,
      -112
    ],
    [
      175,
      -112
    ],
    [
      -125,
      35
    ],
    [
      0,
      35
    ],
    [
      125,
      35
    ]
  ],
  "upright": false,
  "sizes": [
    27,
    35,
    100,
    100,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm cửa A để quay trục +90°, bấm cửa B quay ngược; cửa C đi theo A. A và C quay cùng chiều, B quay ngược chiều. Chỉ khi ba khe nằm ngang mới mở khóa và Bạn đi qua. Bấm Bạn khi còn dọc thì bị chặn; đang đi qua thì khóa thao tác quay. Cờ xanh đặt lại.",
    "call": "Hiện đường thông qua các tầng thẳng hàng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 1.9
          }
        ],
        "expect": {
          "Góc": 90,
          "thirdDir": 90,
          "fourthDir": -90,
          "fifthDir": 90,
          "Thông": 1,
          "otherVisible": 0,
          "Qua": 1,
          "x": 175
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          }
        ],
        "expect": {
          "Góc": -90,
          "thirdDir": -90,
          "fourthDir": 90,
          "fifthDir": -90,
          "Thông": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Góc": 180,
          "thirdDir": 180,
          "fourthDir": 180,
          "fifthDir": 180,
          "Thông": 0,
          "otherVisible": 1,
          "Qua": 0,
          "x": -175
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "delay": 0.1
          },
          {
            "actor": 3
          },
          {
            "delay": 1.9
          }
        ],
        "expect": {
          "Góc": 90,
          "Thông": 1,
          "Qua": 1,
          "x": 175,
          "Bận": 0
        }
      }
    ]
  },
  "varPositions": {
    "Góc": [
      6,
      6
    ],
    "Thông": [
      145,
      6
    ],
    "Qua": [
      285,
      6
    ]
  }
});
