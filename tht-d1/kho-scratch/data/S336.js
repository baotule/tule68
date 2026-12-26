makeLesson("S336", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        0,
        -90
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
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Chọn",
            1
          ],
          [
            "send",
            "Rơi"
          ],
          [
            "glide",
            0.3,
            -130,
            -90
          ],
          [
            "go",
            -130,
            65
          ],
          [
            "set",
            "Bận",
            0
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
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Chọn",
            2
          ],
          [
            "send",
            "Rơi"
          ],
          [
            "glide",
            0.3,
            0,
            -90
          ],
          [
            "go",
            0,
            65
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      4,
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
            "set",
            "Chọn",
            3
          ],
          [
            "send",
            "Rơi"
          ],
          [
            "glide",
            0.3,
            130,
            -90
          ],
          [
            "go",
            130,
            65
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Rơi"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Đúng"
          ],
          4
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Chọn"
              ],
              [
                "item",
                [
                  "+",
                  [
                    "var",
                    "Đúng"
                  ],
                  1
                ],
                "Mẫu"
              ]
            ],
            [
              [
                "go",
                [
                  "item",
                  [
                    "var",
                    "Chọn"
                  ],
                  "XX"
                ],
                -90
              ],
              [
                "push",
                [
                  "var",
                  "Chọn"
                ],
                "Dãy"
              ],
              [
                "add",
                "Đúng",
                1
              ]
            ],
            [
              [
                "add",
                "Sai",
                1
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Đúng",
    "Sai",
    "Bận"
  ],
  "lists": {
    "Mẫu": [
      1,
      3,
      1,
      2
    ],
    "Dãy": [],
    "XX": [
      -130,
      0,
      130
    ]
  },
  "hiddenVars": [
    "Bận",
    "Chọn"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Chọn"
        ],
        [
          "item",
          1,
          "Mẫu"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đúng": 4,
    "Sai": 1,
    "list": "1,3,1,2",
    "x": 0,
    "y": -90
  },
  "hint": "Mẫu khác:Đổi thành 3–2–3–1.",
  "positions": [
    [
      0,
      -90
    ],
    [
      175,
      -125
    ],
    [
      -130,
      65
    ],
    [
      0,
      65
    ],
    [
      130,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    25,
    100,
    100,
    100
  ],
  "layers": [
    4,
    3,
    3,
    3,
    3
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Mẫu quả 1–3–1–2. Bấm quả cho rơi xuống; Giỏ chỉ chạy tới quả đúng tiếp theo để hứng. Quả sai rơi rồi trở lại, không dài thêm mẫu. Chờ hết mỗi lượt. Cờ xanh xóa dãy đã hứng.",
    "call": "Hiện chiều dài mẫu đã hoàn thành",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.5
          },
          {
            "actor": 3
          },
          {
            "delay": 0.5
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          },
          {
            "actor": 2
          },
          {
            "delay": 0.5
          },
          {
            "actor": 3
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Đúng": 4,
          "Sai": 1,
          "list": "1,3,1,2",
          "x": 0,
          "y": -90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.5
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Đúng": 0,
          "Sai": 2,
          "list": "",
          "x": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 0.5
          },
          {
            "actor": 2
          },
          {
            "delay": 0.5
          },
          {
            "actor": 4
          },
          {
            "delay": 0.5
          }
        ],
        "expect": {
          "Đúng": 2,
          "Sai": 1,
          "list": "1,3",
          "x": 130
        }
      }
    ]
  },
  "visibleLists": {
    "Mẫu": [
      6,
      6,
      95,
      85
    ],
    "Dãy": [
      375,
      6,
      95,
      85
    ]
  },
  "varPositions": {
    "Đúng": [
      120,
      6
    ],
    "Sai": [
      230,
      6
    ]
  },
  "printCompact": true
});
