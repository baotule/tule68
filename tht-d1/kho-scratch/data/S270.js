makeLesson("S270", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Số",
        2
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "show"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Thẻ"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "send",
        "Thẻ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Thẻ"
      ],
      [
        "show"
      ],
      [
        "set",
        "Số",
        [
          "+",
          2,
          [
            "mod",
            [
              "-",
              [
                "+",
                [
                  "var",
                  "Số"
                ],
                1
              ],
              2
            ],
            4
          ]
        ]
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
            "mod",
            [
              "var",
              "Số"
            ],
            2
          ],
          0
        ],
        [
          [
            "if",
            [
              "not",
              [
                "contains",
                [
                  "var",
                  "Số"
                ],
                "Dãy"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Số"
                ],
                "Dãy"
              ],
              [
                "send",
                "Qua"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Qua"
      ],
      [
        "hide"
      ]
    ]
  ],
  "vars": [
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "mod",
          [
            "var",
            "Số"
          ],
          2
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Số": 2,
    "visible": 0,
    "list": "2"
  },
  "hint": "Cửa chia hết 3:Thay phép chia dư.",
  "positions": [
    [
      -110,
      -45
    ],
    [
      145,
      -65
    ],
    [
      105,
      65
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    35,
    75
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Thẻ số đổi 2,3,4,5. Bấm Ổ khóa để thử thẻ: chỉ chẵn và chưa có trong Dãy thì cửa mở, lưu số đã dùng; thẻ biến mất cho tới khi bấm cửa chọn thẻ mới.",
    "call": "Thẻ hợp lệ biến mất sau lượt qua",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số": 2,
          "visible": 0,
          "list": "2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số": 3,
          "visible": 1,
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số": 4,
          "list": "2,4",
          "visible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Số": 2,
          "visible": 1,
          "list": "2"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      175,
      70,
      110,
      125
    ]
  }
});
